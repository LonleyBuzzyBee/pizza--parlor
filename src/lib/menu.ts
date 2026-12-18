// Original prices in integer cents; no base price or new fee is introduced.
export type MenuItem = Readonly<{ id: string; name: string; price: number; detail?: string }>;
export type GroupId = 'size' | 'vegetable' | 'meat' | 'sauce' | 'cheese' | 'dipping';
type MenuGroup = Readonly<{ id: GroupId; label: string; single?: boolean; items: readonly MenuItem[] }>;
export type Selection = Partial<Record<GroupId, readonly string[]>>;
const options = (values: readonly (readonly [string, string, number, string?])[]): readonly MenuItem[] =>
  Object.freeze(values.map(([id, name, dollars, detail]) => Object.freeze({ id, name, price: dollars * 100, ...(detail ? { detail } : {}) })));

export const CLASSICS = options([
  ['pepperoni', 'Pepperoni', 11], ['hawaiian', 'Hawaiian', 12],
  ['four-cheese', 'Four Cheese', 13], ['buffalo-chicken', 'Buffalo Chicken', 14],
]);
export const GROUPS: readonly MenuGroup[] = Object.freeze([
  { id: 'size', label: 'Size', single: true, items: options([
    ['small', 'Small', 1, '8–10 in · 6 slices'], ['medium', 'Medium', 2, '12 in · 8 slices'],
    ['large', 'Large', 3, '14 in · 10 slices'], ['extra-large', 'Extra-large', 4, '16–18 in · 12 slices'],
  ]) },
  { id: 'vegetable', label: 'Vegetable toppings', items: options([
    ['mushrooms', 'Mushrooms', 1], ['olives', 'Olives', 2], ['onions', 'Onions', 3], ['spinach', 'Spinach', 4],
  ]) },
  { id: 'meat', label: 'Meat & plant-based toppings', items: options([
    ['sausage', 'Sausage', 1], ['pepperoni', 'Pepperoni', 2], ['vegan-sausage', 'Vegan Sausage', 3], ['vegan-pepperoni', 'Vegan Pepperoni', 4],
  ]) },
  { id: 'sauce', label: 'Sauce', items: options([
    ['pesto', 'Pesto', 1], ['marinara', 'Marinara', 2], ['vodka', 'Vodka Sauce', 3], ['white-garlic', 'White Garlic', 4],
  ]) },
  { id: 'cheese', label: 'Cheese', items: options([
    ['mozzarella', 'Mozzarella', 1], ['feta', 'Feta', 2], ['cheddar', 'Cheddar', 3], ['gouda', 'Gouda', 4],
  ]) },
  { id: 'dipping', label: 'Dipping sauce', items: options([
    ['ranch', 'Ranch', 1], ['marinara', 'Marinara', 2], ['garlic-butter', 'Garlic Butter', 3], ['hot-sauce', 'Hot Sauce', 4],
  ]) },
] satisfies MenuGroup[]);
const currency = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
export const money = (cents: number): string => currency.format(cents / 100);
export const menuPrice = (cents: number): string => '$' + (cents / 100).toString();
export const classicPrice = (id: string): number => CLASSICS.find(item => item.id === id)?.price ?? 0;
export function customItems(selection: Selection = {}) {
  return GROUPS.flatMap(group => {
    const ids = new Set(selection[group.id] ?? []);
    const matches = group.items.filter(item => ids.has(item.id));
    return (group.single ? matches.slice(0, 1) : matches).map(item => ({ ...item, group: group.label, groupId: group.id }));
  });
}
export const customPrice = (selection: Selection = {}): number => customItems(selection).reduce((sum, item) => sum + item.price, 0);
export function changeSelection(selection: Selection, groupId: GroupId, itemId: string): Selection {
  const group = GROUPS.find(candidate => candidate.id === groupId);
  if (!group?.items.some(item => item.id === itemId)) return selection;
  const previous = selection[groupId] ?? [];
  const next = group.single ? [itemId] : previous.includes(itemId) ? previous.filter(id => id !== itemId) : [...previous, itemId];
  return { ...selection, [groupId]: next };
}
