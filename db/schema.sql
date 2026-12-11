-- Searches that found nothing, counted per day. Run once against the D1 database.
CREATE TABLE IF NOT EXISTS misses (
  q   TEXT NOT NULL,
  day TEXT NOT NULL,
  n   INTEGER NOT NULL DEFAULT 1,
  PRIMARY KEY (q, day)
);

-- Most-searched missing items over the last 30 days:
-- SELECT q, SUM(n) AS searches FROM misses WHERE day >= date('now', '-30 days') GROUP BY q ORDER BY searches DESC LIMIT 50;
