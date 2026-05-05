export class Inventory {
  constructor(slotCount = 36) {
    this.slots = Array.from({ length: slotCount }, () => null);
  }

  getAll() {
    return this.slots;
  }

  add(stack) {
    const emptySlotIndex = this.slots.findIndex((slot) => slot === null);
    if (emptySlotIndex === -1) return false;
    this.slots[emptySlotIndex] = { ...stack };
    return true;
  }
}
