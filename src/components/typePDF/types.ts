export interface DocumentData {
  id: string;
  name: string;
  description: string;
  category: string;
  preview: string[];
}

export interface SelectCardProps {
  data: DocumentData;
  onSelect?: (data: DocumentData) => void;
  selectedId?: string;
}

export interface SelectMapProps {
  onSelect?: (data: DocumentData) => void;
  selectedId?: string;
}