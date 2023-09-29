import palette from '@/themes/palettes/light.palette';

interface Props {
  editable?: boolean;
  error?: string;
  value?: string;
}

export const getBorderColor = (props: Props) => {
  if (props.editable === false) {
    return palette.icon.stroke;
  }

  if (props.error) {
    return palette.system.error;
  }

  if (props.value === '') {
    return palette.icon.stroke;
  }

  return palette.text.hints;
};
