CREATE TABLE IF NOT EXISTS payments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    user_id UUID NOT NULL
        REFERENCES users(id)
        ON DELETE CASCADE,

    customer_id VARCHAR(100) NOT NULL,

    amount NUMERIC(14,2) NOT NULL
        CHECK (amount > 0),

    currency VARCHAR(3) NOT NULL
        DEFAULT 'INR',

    gateway VARCHAR(30) NOT NULL,

    status VARCHAR(30) NOT NULL,

    razorpay_order_id VARCHAR(100)
        UNIQUE,

    razorpay_payment_id VARCHAR(100),

    failure_reason TEXT,

    created_at TIMESTAMPTZ NOT NULL
        DEFAULT NOW(),

    updated_at TIMESTAMPTZ NOT NULL
        DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS
idx_payments_user_id
ON payments(user_id);

CREATE INDEX IF NOT EXISTS
idx_payments_status
ON payments(status);