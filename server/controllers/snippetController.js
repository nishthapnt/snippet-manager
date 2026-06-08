import Snippet from '../models/Snippet.js';

// GET /api/snippets — get all snippets for logged-in user
export const getSnippets = async (req, res) => {
  try {
    const { search, language, tag } = req.query;

    // start with base filter — only this user's snippets
    let filter = { userId: req.user._id };

    // add search filter if provided
    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },    // i = case insensitive
        { tags: { $in: [new RegExp(search, 'i')] } }
      ];
    }

    // filter by language if provided
    if (language) {
      filter.language = language.toLowerCase();
    }

    // filter by tag if provided
    if (tag) {
      filter.tags = { $in: [tag] };
    }

    const snippets = await Snippet.find(filter).sort({ createdAt: -1 }); // newest first
    res.json(snippets);

  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// GET /api/snippets/:id — get single snippet
export const getSnippetById = async (req, res) => {
  try {
    const snippet = await Snippet.findById(req.params.id);

    if (!snippet) {
      return res.status(404).json({ message: 'Snippet not found' });
    }

    // make sure this snippet belongs to the requesting user
    if (snippet.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    res.json(snippet);

  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// POST /api/snippets — create new snippet
export const createSnippet = async (req, res) => {
  try {
    const { title, description, language, tags, content } = req.body;

    const snippet = await Snippet.create({
      title,
      description,
      language: language.toLowerCase(),
      tags,
      content,
      userId: req.user._id    // comes from the protect middleware
    });

    res.status(201).json(snippet);

  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// PUT /api/snippets/:id — update snippet
export const updateSnippet = async (req, res) => {
  try {
    const snippet = await Snippet.findById(req.params.id);

    if (!snippet) {
      return res.status(404).json({ message: 'Snippet not found' });
    }

    // ownership check — users can only edit their own snippets
    if (snippet.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    const { title, description, language, tags, content } = req.body;

    // only update fields that were actually sent
    snippet.title = title ?? snippet.title;
    snippet.description = description ?? snippet.description;
    snippet.language = language ? language.toLowerCase() : snippet.language;
    snippet.tags = tags ?? snippet.tags;
    snippet.content = content ?? snippet.content;

    const updated = await snippet.save();
    res.json(updated);

  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// DELETE /api/snippets/:id — delete snippet
export const deleteSnippet = async (req, res) => {
  try {
    const snippet = await Snippet.findById(req.params.id);

    if (!snippet) {
      return res.status(404).json({ message: 'Snippet not found' });
    }

    // ownership check
    if (snippet.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    await snippet.deleteOne();
    res.json({ message: 'Snippet deleted' });

  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};