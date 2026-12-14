import {
  Ban,
  Bath,
  BatteryCharging,
  BedDouble,
  Bike,
  BookOpen,
  Briefcase,
  Building,
  Building2,
  Cat,
  CheckCircle2,
  Clock,
  Coffee,
  DoorClosed,
  DoorOpen,
  GraduationCap,
  HeartHandshake,
  Home,
  Laptop,
  LayoutGrid,
  MapPin,
  MessageSquareHeart,
  Moon,
  PawPrint,
  Receipt,
  RefreshCw,
  ShieldCheck,
  Shirt,
  Sparkles,
  Sun,
  Sunrise,
  UserCheck,
  Users,
  Utensils,
  VolumeX,
  Wifi,
  Wind,
  Zap,
} from 'lucide-react';
import type { QuestionnaireIconKey } from '../../data/questionnaireOptions';

export function QuestionnaireIcon({
  name,
  className = 'h-4 w-4',
}: {
  name: QuestionnaireIconKey;
  className?: string;
}) {
  switch (name) {
    case 'GraduationCap':
      return <GraduationCap className={className} aria-hidden="true" />;
    case 'Briefcase':
      return <Briefcase className={className} aria-hidden="true" />;
    case 'Laptop':
      return <Laptop className={className} aria-hidden="true" />;
    case 'MapPin':
      return <MapPin className={className} aria-hidden="true" />;
    case 'BedDouble':
      return <BedDouble className={className} aria-hidden="true" />;
    case 'Home':
      return <Home className={className} aria-hidden="true" />;
    case 'Users':
      return <Users className={className} aria-hidden="true" />;
    case 'LayoutGrid':
      return <LayoutGrid className={className} aria-hidden="true" />;
    case 'Building2':
      return <Building2 className={className} aria-hidden="true" />;
    case 'Building':
      return <Building className={className} aria-hidden="true" />;
    case 'Wifi':
      return <Wifi className={className} aria-hidden="true" />;
    case 'Wind':
      return <Wind className={className} aria-hidden="true" />;
    case 'Bath':
      return <Bath className={className} aria-hidden="true" />;
    case 'Bike':
      return <Bike className={className} aria-hidden="true" />;
    case 'Shirt':
      return <Shirt className={className} aria-hidden="true" />;
    case 'Utensils':
      return <Utensils className={className} aria-hidden="true" />;
    case 'ShieldCheck':
      return <ShieldCheck className={className} aria-hidden="true" />;
    case 'Zap':
      return <Zap className={className} aria-hidden="true" />;
    case 'Sun':
      return <Sun className={className} aria-hidden="true" />;
    case 'BatteryCharging':
      return <BatteryCharging className={className} aria-hidden="true" />;
    case 'Sparkles':
      return <Sparkles className={className} aria-hidden="true" />;
    case 'CheckCircle2':
      return <CheckCircle2 className={className} aria-hidden="true" />;
    case 'Coffee':
      return <Coffee className={className} aria-hidden="true" />;
    case 'Sunrise':
      return <Sunrise className={className} aria-hidden="true" />;
    case 'Clock':
      return <Clock className={className} aria-hidden="true" />;
    case 'Moon':
      return <Moon className={className} aria-hidden="true" />;
    case 'RefreshCw':
      return <RefreshCw className={className} aria-hidden="true" />;
    case 'Ban':
      return <Ban className={className} aria-hidden="true" />;
    case 'DoorOpen':
      return <DoorOpen className={className} aria-hidden="true" />;
    case 'BookOpen':
      return <BookOpen className={className} aria-hidden="true" />;
    case 'HeartHandshake':
      return <HeartHandshake className={className} aria-hidden="true" />;
    case 'Cat':
      return <Cat className={className} aria-hidden="true" />;
    case 'PawPrint':
      return <PawPrint className={className} aria-hidden="true" />;
    case 'VolumeX':
      return <VolumeX className={className} aria-hidden="true" />;
    case 'Receipt':
      return <Receipt className={className} aria-hidden="true" />;
    case 'MessageSquareHeart':
      return <MessageSquareHeart className={className} aria-hidden="true" />;
    case 'UserCheck':
      return <UserCheck className={className} aria-hidden="true" />;
    case 'DoorClosed':
      return <DoorClosed className={className} aria-hidden="true" />;
  }
}
