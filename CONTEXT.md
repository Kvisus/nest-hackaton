# Hackathon Platform

Backend for organizing and running hackathons: people register, form teams, and submit projects.

## Language

**Hackathon**:
A time-bounded event that organizers run, and that people participate in by joining teams and submitting projects. It has a status of OPEN or CLOSED. While OPEN, PARTICIPANTs may create or join Teams and update their Project; while CLOSED, those writes stop.
_Avoid_: Event (too generic for this product), Competition

**User**:
A person with an account on the platform. Capabilities come from a single global Role, not from separate person types. New Users are created as PARTICIPANT. ORGANIZER is assigned only by promotion outside normal signup (e.g. seed). Any authenticated User may read Hackathons, Teams, and Projects; writes are gated by Role and Team membership.
_Avoid_: Account, Member, Participant (as a distinct entity), Organizer (as a distinct entity)

**Role**:
A global capability label attached to a User (not scoped per Hackathon). In v1 the values are PARTICIPANT and ORGANIZER. Roles are exclusive: ORGANIZER creates, opens, and closes any Hackathon and may view Teams and Projects; PARTICIPANT competes via Teams and Projects. An ORGANIZER does not join Teams or update Projects.
_Avoid_: Permission (too fine-grained), Access level, ADMIN, JUDGE (deferred), Hackathon owner (no per-Hackathon ownership in v1)

**Team**:
A group of Users competing together in exactly one Hackathon. Solo participants form a one-person Team. A User belongs to at most one Team per Hackathon. While the Hackathon is OPEN, any PARTICIPANT not already on a Team in that Hackathon may create a Team or join an existing one (no invites), and any member may leave. If the last member leaves, the Team and its Project (if any) are removed.
_Avoid_: Group, Squad, Registration (as a separate entity), Invite

**Project**:
The deliverable of a Team for its Hackathon. One Project per Team. While the Hackathon is OPEN, any member of that Team may create or update the Project. Updating it is a new submission of the same Project, not a new entity.
_Avoid_: Submission, Entry, Product, Team leader (no leader role in v1)
