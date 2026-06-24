import { type SchemaTypeDefinition } from 'sanity'
import { amenity } from './amenity'
import { user } from './user'
import { lead } from './lead'
import { agent } from './agent'
import { property } from './property'

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [property, agent, lead, user, amenity],
}
