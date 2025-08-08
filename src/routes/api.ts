import { Router } from 'express';

const leads = Router();
const contacts = Router();
const opportunities = Router();

// Lead routes
leads.get('/', (req, res) => res.send('Get all leads'));
leads.post('/', (req, res) => res.send('Create lead'));
leads.get('/:id', (req, res) => res.send('Get specific lead'));
leads.put('/:id', (req, res) => res.send('Update lead'));
leads.delete('/:id', (req, res) => res.send('Delete lead'));

// Contact routes
contacts.get('/', (req, res) => res.send('Get all contacts'));
contacts.post('/', (req, res) => res.send('Create contact'));
contacts.get('/:id', (req, res) => res.send('Get specific contact'));
contacts.put('/:id', (req, res) => res.send('Update contact'));
contacts.delete('/:id', (req, res) => res.send('Delete contact'));

// Opportunity routes
opportunities.get('/', (req, res) => res.send('Get all opportunities'));
opportunities.post('/', (req, res) => res.send('Create opportunity'));
opportunities.get('/:id', (req, res) => res.send('Get specific opportunity'));
opportunities.put('/:id', (req, res) => res.send('Update opportunity'));
opportunities.delete('/:id', (req, res) => res.send('Delete opportunity'));

export default { leads, contacts, opportunities };