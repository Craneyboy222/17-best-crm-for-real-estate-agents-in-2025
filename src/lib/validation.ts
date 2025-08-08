import Joi from 'joi';

export const leadSchema = Joi.object({
  name: Joi.string().max(255).required(),
  email: Joi.string().email().required(),
  phone: Joi.string().max(50).optional(),
  status: Joi.string().max(50).required(),
});

export const contactSchema = Joi.object({
  name: Joi.string().max(255).required(),
  email: Joi.string().email().required(),
  phone: Joi.string().max(50).optional(),
  company: Joi.string().max(255).optional(),
});

export const opportunitySchema = Joi.object({
  lead_id: Joi.number().required(),
  stage: Joi.string().max(50).required(),
  value: Joi.number().precision(2).required(),
  close_date: Joi.date().required(),
});