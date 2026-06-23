import { useEffect, useState } from 'react';
import { Keyboard, type KeyboardEvent } from 'react-native';

import { isiOS } from '@/utils/platform';

interface KeyboardHeightProps {
  keyboardHeight: number;
  keyboardWillShow: boolean;
  keyboardPersistHeight: number;
}

export const useKeyboardHeight = (): KeyboardHeightProps => {
  const [keyboardHeight, setKeyboardHeight] = useState(0);
  const [keyboardWillShow, setKeyboardWillShow] = useState(false);
  const [keyboardPersistHeight, setKeyboardPersistHeight] = useState(0);

  function onKeyboardShow(event: KeyboardEvent): void {
    setKeyboardHeight(event.endCoordinates.height);
    setKeyboardPersistHeight(event.endCoordinates.height);

    setKeyboardWillShow(true);
  }

  function onKeyboardHide(): void {
    setKeyboardHeight(0);

    setKeyboardWillShow(false);
  }

  useEffect(() => {
    const onShow = Keyboard.addListener(
      isiOS ? 'keyboardWillShow' : 'keyboardDidShow',
      onKeyboardShow,
    );
    const onHide = Keyboard.addListener(
      isiOS ? 'keyboardWillHide' : 'keyboardDidHide',
      onKeyboardHide,
    );

    return () => {
      onShow.remove();
      onHide.remove();
    };
  }, []);

  return { keyboardHeight, keyboardWillShow, keyboardPersistHeight };
};
