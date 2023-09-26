import palette from '@/themes/palettes/light.palette';

interface Props {
  editable?: boolean;
  error?: string;
}

export const getBorderColor = (props: Props) => {
  if (props.editable === false) {
    return palette.icon.stroke;
  }

  if (props.error) {
    return palette.system.error;
  }

  return palette.text.hints;
};
