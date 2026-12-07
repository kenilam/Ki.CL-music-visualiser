// Hooks
import { useTranslation } from 'design/hooks';

const Words = ({ context }: { context: 'failed' | 'cookies' }) => {
  const { t } = useTranslation('music-visualiser');

  return t('session', { context });
};

export { Words };
