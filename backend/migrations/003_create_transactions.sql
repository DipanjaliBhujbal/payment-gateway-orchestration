CREATE TABLE IF NOT EXISTS transactions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    payment_id UUID NOT NULL
        REFERENCES payments(id)
        ON DELETE CASCADE,

    user_id UUID NOT NULL
        REFERENCES users(id)
        ON DELETE CASCADE,

    gateway VARCHAR(30) NOT NULL,

    gateway_transaction_id VARCHAR(100),

    status VARCHAR(30) NOT NULL,

    amount NUMERIC(14,2) NOT NULL
        CHECK (amount > 0),

    currency VARCHAR(3) NOT NULL,

    created_at TIMESTAMPTZ NOT NULL
        DEFAULT NOW(),

    updated_at TIMESTAMPTZ NOT NULL
        DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS
idx_transactions_user_id
ON transactions(user_id);

CREATE INDEX IF NOT EXISTS
idx_transactions_payment_id
ON transactions(payment_id);