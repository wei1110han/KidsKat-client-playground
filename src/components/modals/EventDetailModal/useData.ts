import { Child } from '@/bus/child';
import { eventActions, eventSelectors } from '@/bus/event';
import { familySelectors } from '@/bus/family';
import { uiSelectors } from '@/bus/ui';
import { isApiError } from '@/guards';
import {
  getEventDate,
  groupGuestNotesByFamilyId,
  groupKidsByFamily,
  showToast,
} from '@/helpers';
import {
  useActionMiddleware,
  useAppDispatch,
  useQueryRefresh,
  useSubscription,
} from '@/hooks';
import { useEffect, useMemo, useState } from 'react';
import { useSelector } from 'react-redux';
import { useApiHandler } from './useApiHandler';
import { refreshSelectors } from '@/bus/refresh';
import moment from 'moment-timezone';

interface Props {
  id: number;
  onClose: () => void;
}

type ModalTypes =
  | 'actions'
  | 'form'
  | 'form_duplicate'
  | 'hosts'
  | 'note'
  | 'note-to-host'
  | 'location'
  | 'subscription-limit'
  | 'remind'
  | 'contact-friend'
  | 'create-invite';

export const useData = ({ id, onClose }: Props) => {
  const { isSubscribed, isTrial } = useSubscription();
  const { runApiAction } = useApiHandler();
  const dispatch = useAppDispatch();

  const [modalType, setModalType] = useState<ModalTypes | ''>('');
  const [selectedChildren, setSelectedChildren] = useState<Child.Item[]>([]);
  const [_id, _setId] = useState<number>(id);
  const [isChildrenSet, setIsChildrenSet] = useState(false);

  const today = useSelector(refreshSelectors.getDate);
  const isLoading = useSelector(uiSelectors.getLoading('event_detail'));
  const isLoadingActions = useSelector(uiSelectors.getLoading('event_actions'));
  const detail = useSelector(eventSelectors.getDetail);
  const myFamily = useSelector(familySelectors.getMyDetail);

  const guestNoteFromMyFamily = useSelector(
    eventSelectors.getGuestNoteByFamily(myFamily?.id),
  );

  const guestNotesByFamilyId = useMemo(
    () => groupGuestNotesByFamilyId(detail?.guestNotes || []),
    [detail?.guestNotes],
  );

  const kids = useMemo(() => {
    if (!detail?.hostKids) return [];

    const groupedGuestKids = groupKidsByFamily(detail.guestKids || []);

    const seenFamilies = new Set<number>();

    const kidsWithGuestNote = groupedGuestKids.map(child => {
      const isFirstInFamily =
        child.familyId && !seenFamilies.has(child.familyId);

      if (child.familyId) {
        seenFamilies.add(child.familyId);
      }

      const guestNote =
        isFirstInFamily && child.familyId
          ? guestNotesByFamilyId[child.familyId]
          : '';

      return {
        ...child,
        isAccepted: child.status === 'COMING',
        guestNote,
      };
    });

    return kidsWithGuestNote;
  }, [detail, guestNotesByFamilyId]);

  const isCanEdited = useMemo(() => {
    if (!detail) return null;

    return !moment(new Date(detail.endDate)).isBefore();
  }, [detail]);

  const isEnded = useMemo(() => {
    if (!detail) return '';

    return moment().isAfter(moment(detail.endDate));
  }, [today, detail]);

  const isMine = useMemo(
    () => detail?.hostFamily === myFamily?.id,
    [myFamily, detail],
  );

  const accepted = useMemo(
    () =>
      myFamily
        ? detail?.guestKids?.filter(
            ({ familyId, status }) =>
              familyId === myFamily?.id && status === 'COMING',
          ) || null
        : null,
    [detail, myFamily],
  );

  const isUpdated = useMemo(() => {
    return !![...(accepted || []), ...selectedChildren].find(
      (item, index, arr) => {
        const result = arr.findIndex(
          ({ id }, _index) => _index !== index && id == item.id,
        );
        return result === -1;
      },
    );
  }, [selectedChildren, accepted]);

  const onDuplicate = useActionMiddleware(() => {
    if (!isEnded && !isMine) {
      return setModalType('note-to-host');
    }

    if (!isEnded) {
      return setModalType('actions');
    }

    if (isSubscribed || isTrial) {
      return setModalType('form_duplicate');
    }

    setModalType('subscription-limit');
  });

  const onAccept = useActionMiddleware(async () => {
    if (!detail) return;
    const comingKids = selectedChildren.map(({ id }) => id);
    const noReplyKids = (detail?.guestKids || [])
      .filter(
        ({ familyId, id }) =>
          familyId === myFamily?.id && !comingKids.includes(id),
      )
      .map(({ id }) => id);

    const response = await dispatch(
      eventActions.acceptItemAsync({
        comingKids,
        noReplyKids,

        id: detail.id,
        date: getEventDate(detail),
        type: detail.type,
      }),
    ).unwrap();

    if (isApiError(response)) {
      return showToast({
        title: response.error.message,
        type: 'error',
        position: 'top',
      });
    }

    onClose();
    setTimeout(() => {
      showToast({
        title: 'Your reply is sent to the host',
        type: 'info',
        props: {
          icon: 'funny_face',
          hasAdditionalMargin: true,
        },
      });
    }, 100);
  });

  const onCreateNoteToHost = useActionMiddleware(async (note: string) => {
    if (!id || !detail) return;

    const response = await runApiAction(
      eventActions.createNoteAsync,
      { eventId: id, note },
      'Your note is sent to the host',
    );

    if (response && !isApiError(response)) {
      _setId(response.event.eventId);
    }

    setModalType('');
  });

  const onUpdateNoteToHost = useActionMiddleware(async (note: string) => {
    if (!id || !guestNoteFromMyFamily) return;

    const response = await runApiAction(
      eventActions.updateNoteAsync,
      { noteId: guestNoteFromMyFamily.id, note },
      'Your note is sent to the host',
    );

    if (response && !isApiError(response)) {
      _setId(response.event.eventId);
    }

    setModalType('');
  });

  const onUpdateNote = useActionMiddleware(async (note: string) => {
    if (!id || !detail) return;

    const response = await runApiAction(
      eventActions.updateItemAsync,
      {
        id,
        data: {
          note,
        },
      },
      'Update sent to your friends',
    );

    if (response && !isApiError(response)) {
      _setId(response.event.id);
    }

    setModalType('');
  });

  useEffect(() => {
    setIsChildrenSet(false);
  }, [id]);

  useQueryRefresh({
    fetcher: eventActions.fetchDetailAsync,
    params: useMemo(() => ({ id: _id }), [_id]),
    prefetch: () => {
      if (!id) {
        setSelectedChildren([]);
      }
    },
    isSkipQueryChecker: () => !id || !!modalType,
  });

  useEffect(() => {
    _setId(id);
    setIsChildrenSet(false);
  }, [id]);

  useEffect(() => {
    if (!id) {
      dispatch(eventActions.clearDetail());
    }
    setIsChildrenSet(false);
  }, [id]);

  useEffect(() => {
    if (!detail) return;

    if (!isChildrenSet && accepted) {
      setSelectedChildren(accepted);
      setIsChildrenSet(true);
    }
  }, [isChildrenSet, accepted, detail]);

  const contactPhoneNumber = detail?.createdByUser?.phoneNumber;

  return {
    isLoading: isLoading && detail?.id !== id,
    isLoadingActions,
    detail,
    isMine,
    selectedChildren,
    kids,
    setSelectedChildren,
    isUpdated,
    setId: _setId,
    modalType,
    setModalType,
    newId: _id,
    isEnded,
    isCanEdited,
    hasAccess: isSubscribed || isTrial,
    onAccept,
    onDuplicate,
    onUpdateNote,
    onCreateNoteToHost,
    onUpdateNoteToHost,
    guestNoteFromMyFamily,
    guestNotesByFamilyId,
    contactPhoneNumber,
  };
};
