import React from 'react';
import { Group } from '@/bus/group';
import { Family } from '@/bus/family';
import { FamilyCard, GroupCard } from '@/components';
import { isFamily, isGroup } from '@/guards';

interface ItemCardProps {
  item: Group.Item | Family.Item;
  myFamily: Family.Detail | null;
  setFamily: (family: Family.Item) => void;
  onConnect: (passcode: number) => Promise<void>;
}

export const ItemCard: React.FC<ItemCardProps> = ({ item, myFamily, setFamily, onConnect }) => {
  if (isGroup(item)) {
    return (
      <GroupCard
        group={item}
        onConnect={onConnect}
        isMine={item.ownerFamily.id === myFamily?.id}
      />
    );
  }

  if (isFamily(item)) {
    return (
      <FamilyCard
        family={item}
        isMine={item.id === myFamily?.id}
        onAdd={() => setFamily(item)}
      />
    );
  }

  return null;
};
