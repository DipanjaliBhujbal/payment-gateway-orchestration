CREATE TABLE IF NOT EXISTS idempotency_keys (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    user_id UUID NOT NULL
        REFERENCES users(id)
        ON DELETE CASCADE,

    idempotency_key VARCHAR(255) NOT NULL,

    response_body JSONB NOT NULL,

    status_code INTEGER NOT NULL,

    created_at TIMESTAMPTZ NOT NULL
        DEFAULT NOW(),

    UNIQUE(
        user_id,
        idempotency_key
    )
);

CREATE INDEX IF NOT EXISTS
idx_idempotency_user_key
ON idempotency_keys(
    user_id,
    idempotency_key
);