interface Args<T> {
  entity: T;
  entities: T[];

  key?: keyof T;
}

const isObject = (value: unknown): value is object => typeof value === 'object';

export const getNewArr = <T>({ entities, entity, key }: Args<T>) => {
  if (!isObject(entity) && !isObject(entities[0])) {
    const index = entities.findIndex(_id => _id === entity);

    if (index === -1) {
      return [...entities, entity];
    }

    return [...entities.slice(0, index), ...entities.slice(index + 1)];
  }

  if (!key) return entities;

  const index = entities.findIndex(item => item[key] === entity[key]);

  if (index === -1) {
    return [...entities, entity];
  }

  return [...entities.slice(0, index), ...entities.slice(index + 1)];
};
