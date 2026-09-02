import { IconName } from '@/types'
import {
  ClockIcon as Clock,
  ListBulletIcon as ListBullet,
  ChartBarIcon as ChartBar,
  TrashIcon as Trash,
  FaceFrownIcon as FaceFrown,
  PlusIcon as Plus,
  CheckCircleIcon as CheckCircle,
  ArrowPathIcon as ArrowPath,
  PauseIcon as Pause,
  PlayIcon as Play,
  XMarkIcon as XMark,
  ClipboardDocumentListIcon as ClipboardDocumentList,
} from '@heroicons/vue/24/solid'
import type { Component } from 'vue'

export const ICONS: Record<IconName, Component> = {
  [IconName.CLOCK]: Clock,
  [IconName.LIST_BULLET]: ListBullet,
  [IconName.CHART_BAR]: ChartBar,
  [IconName.TRASH]: Trash,
  [IconName.FACE_FROWN]: FaceFrown,
  [IconName.PLUS]: Plus,
  [IconName.CHECK_CIRCLE]: CheckCircle,
  [IconName.ARROW_PATH]: ArrowPath,
  [IconName.PAUSE]: Pause,
  [IconName.PLAY]: Play,
  [IconName.XMARK]: XMark,
  [IconName.CLIPBOARD_DOCUMENT_LIST]: ClipboardDocumentList,
}
