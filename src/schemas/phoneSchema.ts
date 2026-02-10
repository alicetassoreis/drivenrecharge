import Joi from "joi";

export const phoneSchema = Joi.object({
  number: Joi.string().length(11).required(),
  document: Joi.string().required(),
  name: Joi.string().required(),
  description: Joi.string().required(),
  carrierId: Joi.number().required(),
});
