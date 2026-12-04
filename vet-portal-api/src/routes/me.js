import { Router } from 'express';
import { vetdb } from '../db.js';
import { requireAuth } from '../middleware.js';

const router = Router();
router.use(requireAuth);

router.get('/', (req, res) => {
  res.json({ email: req.user.email });
});

// The owner ID comes from the server-side session, never from the request,
// so a user can only ever see their own animals.
router.get('/animals', async (req, res) => {
  const [owner, animals] = await Promise.all([
    vetdb.query('SELECT name, surname FROM owners WHERE id = $1', [req.user.vetOwnerId]),
    // "note" is deliberately NOT selected: it may hold internal comments for the clinic.
    // Add `a.note` to this query if you want clients to see it.
    vetdb.query(
      `SELECT a.id, a.name, s.name AS species, a.date_of_birth, a.weight_kg::float8 AS weight_kg
         FROM animals a
         JOIN species s ON s.id = a.species_id
        WHERE a.owner_id = $1
        ORDER BY a.name, a.id`,
      [req.user.vetOwnerId],
    ),
  ]);

  res.json({ owner: owner.rows[0] ?? null, animals: animals.rows });
});

export default router;
