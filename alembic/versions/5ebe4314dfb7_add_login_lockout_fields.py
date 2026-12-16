
"""add login lockout fields

Revision ID: 5ebe4314dfb7
Revises: db74644ea41b
"""

from alembic import op
import sqlalchemy as sa


revision = '5ebe4314dfb7'
down_revision = 'db74644ea41b'
branch_labels = None
depends_on = None


def upgrade() -> None:
    op.add_column(
        'users',
        sa.Column(
            'failed_login_attempts',
            sa.Integer(),
            nullable=False,
            server_default='0'
        )
    )

    op.add_column(
        'users',
        sa.Column(
            'locked_until',
            sa.DateTime(timezone=True),
            nullable=True
        )
    )


def downgrade() -> None:
    op.drop_column('users', 'locked_until')
    op.drop_column('users', 'failed_login_attempts')
