export interface ItemStack {
  itemId: string;
  count: number;
}

export class Inventory {
  private readonly slots: Array<ItemStack | null>;

  constructor(slotCount = 36) {
    this.slots = Array.from({ length: slotCount }, () => null);
  }

  getAll(): Array<ItemStack | null> {
    return this.slots;
  }

  add(stack: ItemStack): boolean {
    const emptySlotIndex = this.slots.findIndex((slot) => slot === null);
    if (emptySlotIndex === -1) return false;
    this.slots[emptySlotIndex] = { ...stack };
    return true;
  }
}
