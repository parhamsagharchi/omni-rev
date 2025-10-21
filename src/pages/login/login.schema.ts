import { Rule } from 'antd/es/form';

import i18n from '@/i18n';

export const schema = (): Record<string, Rule[]> => ({
  username: [{ required: true, message: i18n.t('requiredUsername', { ns: 'general' }) }],
  password: [{ required: true, message: i18n.t('requiredPassword', { ns: 'general' }) }],
});
