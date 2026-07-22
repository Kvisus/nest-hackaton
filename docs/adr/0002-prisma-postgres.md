# Prisma with Postgres

We persist domain data in Postgres and access it through Prisma. Local Postgres runs in Docker. Prisma gives typed queries and migrations that fit a Nest feature-module layout; swapping the ORM or database later would be costly, so this choice is recorded up front.
