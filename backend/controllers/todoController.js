const Todo = require('../models/Todo');

const getTodos = async (req, res, next) => {
  try {
    const {
      page = 1,
      limit = 10,
      search = '',
      status = 'all',
      sortBy = 'createdAt',
      sortOrder = 'desc',
      priority = 'all',
    } = req.query;

    const query = { user: req.user._id, isDeleted: false };
    if (search) query.title = { $regex: search, $options: 'i' };
    if (status === 'active') query.completed = false;
    if (status === 'completed') query.completed = true;
    if (priority !== 'all') query.priority = priority;

    const pageNum = Math.max(1, Number(page));
    const limitNum = Math.max(1, Math.min(50, Number(limit)));

    const [items, total] = await Promise.all([
      Todo.find(query)
        .sort({ [sortBy]: sortOrder === 'asc' ? 1 : -1 })
        .skip((pageNum - 1) * limitNum)
        .limit(limitNum),
      Todo.countDocuments(query),
    ]);

    res.json({ items, total, page: pageNum, limit: limitNum });
  } catch (err) {
    next(err);
  }
};

const createTodo = async (req, res, next) => {
  try {
    const { title, description, priority, dueDate } = req.body;
    if (!title) {
      res.status(400);
      throw new Error('Title is required');
    }
    const todo = await Todo.create({
      title,
      description,
      priority,
      dueDate,
      user: req.user._id,
    });
    res.status(201).json(todo);
  } catch (err) {
    next(err);
  }
};

const updateTodo = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { title, completed, description, priority, dueDate } = req.body;

    const todo = await Todo.findOne({ _id: id, user: req.user._id, isDeleted: false });
    if (!todo) {
      res.status(404);
      throw new Error('Todo not found');
    }

    if (title !== undefined) todo.title = title;
    if (completed !== undefined) todo.completed = completed;
    if (description !== undefined) todo.description = description;
    if (priority !== undefined) todo.priority = priority;
    if (dueDate !== undefined) todo.dueDate = dueDate;

    await todo.save();
    res.json(todo);
  } catch (err) {
    next(err);
  }
};

const deleteTodo = async (req, res, next) => {
  try {
    const { id } = req.params;
    const todo = await Todo.findOne({ _id: id, user: req.user._id, isDeleted: false });
    if (!todo) {
      res.status(404);
      throw new Error('Todo not found');
    }

    todo.isDeleted = true;
    await todo.save();
    res.json({ message: 'Todo removed' });
  } catch (err) {
    next(err);
  }
};

const getStats = async (req, res, next) => {
  try {
    const range = String(req.query.range || '7d');
    const days = Number(range.replace(/[^0-9]/g, '')) || 7;
    const since = new Date();
    since.setDate(since.getDate() - days + 1);

    const userMatch = { user: req.user._id };

    const totalsPromise = (async () => {
      const [total, completed, pending, deleted] = await Promise.all([
        Todo.countDocuments({ ...userMatch, isDeleted: false }),
        Todo.countDocuments({ ...userMatch, isDeleted: false, completed: true }),
        Todo.countDocuments({ ...userMatch, isDeleted: false, completed: false }),
        Todo.countDocuments({ ...userMatch, isDeleted: true }),
      ]);

      const todayStart = new Date();
      todayStart.setHours(0, 0, 0, 0);

      const [createdToday, updatedToday, deletedToday] = await Promise.all([
        Todo.countDocuments({ ...userMatch, createdAt: { $gte: todayStart }, isDeleted: false }),
        Todo.countDocuments({ ...userMatch, updatedAt: { $gte: todayStart }, isDeleted: false }),
        Todo.countDocuments({ ...userMatch, updatedAt: { $gte: todayStart }, isDeleted: true }),
      ]);

      return { total, completed, pending, deleted, createdToday, updatedToday, deletedToday };
    })();

    const seriesPromise = (async () => {
      const createdSeries = await Todo.aggregate([
        { $match: { ...userMatch, createdAt: { $gte: since }, isDeleted: false } },
        { $group: { _id: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } }, count: { $sum: 1 } } },
        { $sort: { _id: 1 } },
      ]);

      const completedSeries = await Todo.aggregate([
        { $match: { ...userMatch, updatedAt: { $gte: since }, isDeleted: false, completed: true } },
        { $group: { _id: { $dateToString: { format: '%Y-%m-%d', date: '$updatedAt' } }, count: { $sum: 1 } } },
        { $sort: { _id: 1 } },
      ]);

      const deletedSeries = await Todo.aggregate([
        { $match: { ...userMatch, updatedAt: { $gte: since }, isDeleted: true } },
        { $group: { _id: { $dateToString: { format: '%Y-%m-%d', date: '$updatedAt' } }, count: { $sum: 1 } } },
        { $sort: { _id: 1 } },
      ]);

      return { createdSeries, completedSeries, deletedSeries };
    })();

    const [totals, series] = await Promise.all([totalsPromise, seriesPromise]);
    res.json({ rangeDays: days, totals, series });
  } catch (err) {
    next(err);
  }
};

const seedTodos = async (req, res, next) => {
  try {
    const userId = req.user._id
    const existing = await Todo.countDocuments({ user: userId, isDeleted: false })
    if (existing >= 5) return res.json({ inserted: 0, message: 'Already has data' })

    const now = new Date()
    const samples = [
      { title: 'Prepare project brief', description: 'Draft the initial scope and deliverables.', priority: 'high', dueDate: new Date(now.getTime() + 2*86400000) },
      { title: 'Team sync', description: 'Weekly stand-up meeting notes.', priority: 'medium', dueDate: new Date(now.getTime() + 86400000) },
      { title: 'Design wireframes', description: 'Homepage and dashboard views.', priority: 'medium' },
      { title: 'API integration', description: 'Hook frontend to backend endpoints.', priority: 'high' },
      { title: 'Write tests', description: 'Add unit tests for reducers and services.', priority: 'low' },
    ].map(t => ({ ...t, user: userId }))

    await Todo.insertMany(samples)
    res.json({ inserted: samples.length })
  } catch (err) {
    next(err)
  }
}

module.exports = { getTodos, createTodo, updateTodo, deleteTodo, getStats, seedTodos }; 