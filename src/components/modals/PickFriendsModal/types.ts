interface SelectedItem {
  id: number | null;
  type: 'tag' | 'group' | null;
}

export type SelectedItemState = SelectedItem | null;
