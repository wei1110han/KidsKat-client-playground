import { useSelector } from 'react-redux';
import { useCallback, useEffect, useMemo, useState } from 'react';

import { friendActions, friendSelectors } from '@/bus/friend';
import { tagSelectors } from '@/bus/tag';
import { useQueryRefresh } from '@/hooks';
import { groupActions, groupSelectors } from '@/bus/group';
import { familySelectors } from '@/bus/family';
import { SelectedItemState } from './types';
import { Child } from '@/bus/child';

interface Args {
  onClose: () => void;
  visible: boolean;
  onChange: (children: Child.Item[]) => void;
  onEmailsChange?: (emails: string) => void;
  emailsString?: string;
  value: Child.Item[];
}

export const useData = ({
  onClose,
  visible,
  onChange,
  onEmailsChange,
  emailsString,
  value,
}: Args) => {
  const tags = useSelector(tagSelectors.getItems);
  const fullItems = useSelector(friendSelectors.getFullItems);
  const myFamily = useSelector(familySelectors.getMyDetail);
  const groups = useSelector(groupSelectors.getItems);

  const [selectedItem, setSelectedItem] = useState<SelectedItemState>({
    id: null,
    type: null,
  });

  const [savedEmails, setSavedEmails] = useState<string>('');

  const [children, setChildren] = useState<Child.Item[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (visible) {
      setChildren(value);
      setSavedEmails(emailsString || '');
    }
  }, [visible, emailsString]);

  const handleClose = useCallback(() => {
    setSelectedItem(null);
    onClose();
  }, [setSelectedItem, onClose]);

  const onSubmit = useCallback(() => {
    onChange(children);
    onEmailsChange && onEmailsChange(savedEmails);
    handleClose();
  }, [onChange, onEmailsChange, handleClose, children, savedEmails]);

  const onSingleSubmit = (child: Child.Item) => {
    onChange([child]);
  };

  const isGroupsSelected = selectedItem?.type === 'group';
  const isTagsSelected = selectedItem?.type === 'tag';

  useQueryRefresh({
    fetcher: groupActions.fetchItemsAsync,
    params: useMemo(() => ({}), []),
  });

  useQueryRefresh({
    fetcher: friendActions.fetchItemsAsync,
    params: useMemo(
      () =>
        selectedItem && isTagsSelected && selectedItem.id
          ? { tagId: selectedItem.id }
          : {},
      [selectedItem],
    ),
  });

  const items = useMemo(() => {
    if (!selectedItem?.type) {
      return fullItems;
    }

    if (isTagsSelected) {
      return tags.find(({ id }) => id === selectedItem.id)?.kids || [];
    }

    if (isGroupsSelected) {
      const selectedGroup = groups.find(({ id }) => id === selectedItem.id);

      if (selectedGroup) {
        const { participatedFamilies, ownerFamily } = selectedGroup;

        const updatedParticipatedFamilies = [
          ownerFamily,
          ...participatedFamilies,
        ];

        return updatedParticipatedFamilies.filter((f) => f.id !== myFamily?.id);
      }

      return [];
    }

    return [];
  }, [
    selectedItem,
    fullItems,
    tags,
    groups,
    myFamily,
    isTagsSelected,
    isGroupsSelected,
  ]);

  return {
    items,
    children,
    activeIndex,
    setChildren,
    selectedItem,
    savedEmails,
    setSelectedItem,
    setSavedEmails,
    setActiveIndex,
    handleClose,
    onSingleSubmit,
    onSubmit,
    isGroupsSelected,
  };
};
