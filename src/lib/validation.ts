import Joi from 'joi';

export const userValidationSchema = Joi.object({
  username: Joi.string().alphanum().min(3).max(30).required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(8).required()
});

export const postValidationSchema = Joi.object({
  user_id: Joi.number().integer().required(),
  content: Joi.string().required(),
  media_url: Joi.string().uri().optional(),
  privacy_settings: Joi.object().optional()
});