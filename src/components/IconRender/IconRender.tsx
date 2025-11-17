import * as icons from "react-icons/lu";

type LucideIcons = typeof icons;

type IconName = keyof LucideIcons;

interface Props {
  iconName: IconName;
}

function IconRender({ iconName }: Props) {
  const IconComponent = icons[iconName];

  if (!IconComponent) {
    return <icons.LuHouse />;
  }

  return <IconComponent />;
}

export default IconRender;
