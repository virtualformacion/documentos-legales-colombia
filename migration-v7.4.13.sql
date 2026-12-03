CREATE TABLE IF NOT EXISTS receipts (
 id TEXT PRIMARY KEY, token TEXT NOT NULL, kind TEXT NOT NULL, payer TEXT NOT NULL,
 price INTEGER NOT NULL, transaction_id TEXT NOT NULL UNIQUE, paid_at INTEGER,
 method TEXT, recorded_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS receipts_recorded ON receipts(recorded_at);
INSERT OR IGNORE INTO receipts(id,token,kind,payer,price,transaction_id,recorded_at)
 SELECT id,token,kind,payer,price,transaction_id,created FROM docs
 WHERE status='APPROVED' AND transaction_id IS NOT NULL AND payer IS NOT NULL;
