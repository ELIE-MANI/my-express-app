const express = require('express');
const router = express.Router();
const sequelize = require('../config/database');
const Fruit = require('../models/products');

// Syncs the model to the database — creates the "Fruits" table if it doesn't exist.
// WARNING: force: true drops and recreates the table on every restart.
// This is fine for learning. Never use it on a real production database.
sequelize.sync({ force: false }).then(() => {
  console.log('Fruits table is ready.');
});
// -------------------------------------------------------
// GET /fruits — return all fruits
// -------------------------------------------------------

// Raw SQL: SELECT * FROM "Fruits";

router.get('/', async (req, res) => {
  try {
    const fruits = await Fruit.findAll();
    res.json(fruits);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// -------------------------------------------------------
// GET /fruits/:id — return one fruit
// -------------------------------------------------------

// Raw SQL: SELECT * FROM "Fruits" WHERE id = <id> LIMIT 1;

router.get('/:id', async (req, res) => {
  try {
    const fruit = await Fruit.findByPk(req.params.id);

    if (!fruit) {
      return res.status(404).json({ message: 'Fruit not found' });
    }

    res.json(fruit);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// -------------------------------------------------------
// POST /fruits — add a new fruit
// -------------------------------------------------------

// Raw SQL: INSERT INTO "Fruits" (name, color, "createdAt", "updatedAt")
//          VALUES ('Mango', 'yellow', NOW(), NOW());

router.post('/', async (req, res) => {
  try {
    const fruit = await Fruit.create({
      name:  req.body.name,
      color: req.body.color,
    });

    res.status(201).json(fruit);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// -------------------------------------------------------
// PUT /fruits/:id — update a fruit
// -------------------------------------------------------

// Raw SQL: UPDATE "Fruits"
//          SET name = 'NewName', color = 'NewColor', "updatedAt" = NOW()
//          WHERE id = <id>;

router.put('/:id', async (req, res) => {
  try {
    const fruit = await Fruit.findByPk(req.params.id);

    if (!fruit) {
      return res.status(404).json({ message: 'Fruit not found' });
    }

    await fruit.update({
      name:  req.body.name  || fruit.name,
      color: req.body.color || fruit.color,
    });

    res.json(fruit);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// -------------------------------------------------------
// DELETE /fruits/:id — remove a fruit
// -------------------------------------------------------

// Raw SQL: DELETE FROM "Fruits" WHERE id = <id>;

router.delete('/:id', async (req, res) => {
  try {
    const fruit = await Fruit.findByPk(req.params.id);

    if (!fruit) {
      return res.status(404).json({ message: 'Fruit not found' });
    }

    await fruit.destroy();
    res.json({ message: 'Fruit deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;