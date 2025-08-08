/* Indexes migration */

CREATE INDEX idx_leads_user_id ON leads(user_id);
CREATE INDEX idx_contacts_user_id ON contacts(user_id);
CREATE INDEX idx_opportunities_user_id ON opportunities(user_id);
CREATE INDEX idx_opportunities_lead_id ON opportunities(lead_id);
CREATE INDEX idx_tasks_user_id ON tasks(user_id);