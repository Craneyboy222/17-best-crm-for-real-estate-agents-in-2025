/* Constraints migration */

ALTER TABLE leads
ADD CONSTRAINT chk_leads_status CHECK (status IN ('New', 'Contacted', 'Qualified', 'Lost'));

ALTER TABLE opportunities
ADD CONSTRAINT chk_opportunities_stage CHECK (stage IN ('Prospecting', 'Qualification', 'Proposal', 'Negotiation', 'Closed Won', 'Closed Lost'));

ALTER TABLE tasks
ADD CONSTRAINT chk_tasks_status CHECK (status IN ('Pending', 'In Progress', 'Completed', 'Deferred'));