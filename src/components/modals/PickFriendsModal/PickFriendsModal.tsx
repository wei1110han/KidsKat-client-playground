import { useCallback } from 'react';
import { useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { TabBar, ActionSheetLayout } from '@/components';
import { Child } from '@/bus/child';
import { useData } from './useData';
import { getStyles } from './styles';
import { EmailsTab, FriendsTab, SaveButton } from './components';
import { TabView } from 'react-native-tab-view';
import { RNTabViewProps } from '@/types';
import { ROUTES } from './constants';

interface Props {
  visible: boolean;
  onClose: () => void;
  value: Child.Item[];
  onChange: (children: Child.Item[]) => void;
  onEmailsChange?: (emails: string) => void;
  emailsString?: string;
  title?: string;
  single?: boolean;
  withTags?: boolean;
  withGroups?: boolean;
}

export const PickFriendsModal = ({
  title,
  onClose,
  visible,
  onChange,
  onEmailsChange,
  emailsString,
  value,
  single,
  withTags,
  withGroups,
}: Props) => {
  const insets = useSafeAreaInsets();
  const { width, height } = useWindowDimensions();

  const styles = getStyles({ ...insets, height, title });

  const {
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
  } = useData({
    onClose,
    visible,
    onChange,
    onEmailsChange,
    emailsString,
    value,
  });

  const renderFriendsTab = useCallback(
    () => (
      <>
        <FriendsTab
          single={single}
          withTags={withTags}
          withGroups={withGroups}
          children={children}
          setChildren={setChildren}
          onSubmit={onSubmit}
          onSingleSubmit={onSingleSubmit}
          setActiveIndex={setActiveIndex}
          selectedItem={selectedItem}
          setSelectedItem={setSelectedItem}
          savedEmails={savedEmails}
          items={items}
        />
      </>
    ),
    [
      single,
      withTags,
      withGroups,
      children,
      setChildren,
      onSubmit,
      onSingleSubmit,
      setActiveIndex,
      selectedItem,
      setSelectedItem,
      savedEmails,
      items,
    ],
  );

  const showSaveButtonInEmail = !items?.length;

  const renderEmailsTab = useCallback(
    () => (
      <EmailsTab
        savedEmails={savedEmails}
        setSavedEmails={setSavedEmails}
        showSaveButton={showSaveButtonInEmail}
        onSubmit={onSubmit}
      />
    ),
    [savedEmails, setSavedEmails, showSaveButtonInEmail, onSubmit],
  );

  const renderScene: RNTabViewProps['renderScene'] = ({ route }) =>
    route.key === 'friends' ? renderFriendsTab() : renderEmailsTab();

  const showSaveButton =
    (!single && !!items?.length) || (!items?.length && isGroupsSelected);

  return (
    <ActionSheetLayout
      visible={visible}
      onClose={handleClose}
      title={title}
      contentStyle={styles.modalContent}>
      <TabView
        swipeEnabled={false}
        navigationState={{ index: activeIndex, routes: ROUTES }}
        renderTabBar={props => <TabBar {...props} style={styles.tabBar} />}
        renderScene={renderScene}
        onIndexChange={setActiveIndex}
        initialLayout={{ width }}
      />
      {showSaveButton && <SaveButton onPress={onSubmit} />}
    </ActionSheetLayout>
  );
};
