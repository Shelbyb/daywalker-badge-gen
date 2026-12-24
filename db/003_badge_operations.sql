ALTER TABLE private_badges ADD COLUMN IF NOT EXISTS expires_at timestamptz;
ALTER TABLE private_badges ADD COLUMN IF NOT EXISTS rotated_at timestamptz;
ALTER TABLE private_badges ADD COLUMN IF NOT EXISTS access_count bigint NOT NULL DEFAULT 0;
ALTER TABLE private_badges ADD COLUMN IF NOT EXISTS last_accessed_at timestamptz;
ALTER TABLE private_badges ADD COLUMN IF NOT EXISTS allowed_repos jsonb NOT NULL DEFAULT '[]'::jsonb;
CREATE TABLE IF NOT EXISTS badge_access_log (id bigserial PRIMARY KEY, badge_id uuid NOT NULL REFERENCES private_badges(id) ON DELETE CASCADE, accessed_at timestamptz NOT NULL DEFAULT now(), success boolean NOT NULL DEFAULT true);
CREATE INDEX IF NOT EXISTS badge_access_log_badge_id_idx ON badge_access_log(badge_id, accessed_at DESC);
GRANT SELECT, INSERT, UPDATE, DELETE ON private_badges, badge_access_log TO badgesmith_app;
GRANT USAGE, SELECT ON SEQUENCE badge_access_log_id_seq TO badgesmith_app;
