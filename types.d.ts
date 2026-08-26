import { MaterialIcons } from '@expo/vector-icons'; // Built into Expo

declare global {
  type Contact = {
    id: string;
    name: string;
    phone: string;
    avatar?: string;
    cell: string;
    email : string;
    favourite?: boolean;
  };

  type ContactListItemProps = {
    name: string;
    phone: string;
    avatar?: string;
    onPress: () => void;
  };

  type Profile = {
    name: string;
    email: string;
    phone: string;
    cell: string;
    avatar?: string;
  }

  type ProfileScreenProps = {
    // name: string;
    // email: string;
    // phone: string;
    // cell: string;
    // avatar?: string;
    id: string;
  };

  type ContactThumbnailProps = {
    name: string;
    email?: string;
    phone: string;
    cell?: string;
    avatar?: string,
    favourite?: boolean;
    onPress?: () => void;
    // showDetails?: boolean;
    // size?: number; // Optional size prop for dynamic scaling
  };

  type DetailListItemProps = {
    icon?: keyof typeof MaterialIcons.glyphMap;
    title: string;
    subtitle?: string;
    onPress?: () => void; // Optional onPress for clickable rows
  };
}

export { };
