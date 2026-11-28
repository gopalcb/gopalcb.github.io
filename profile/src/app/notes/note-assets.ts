import { staticNoteAssets } from "./static-note-assets";

export interface NoteAsset {
  name: string;
  originalName: string;
  path: string;
  mediaType: string;
  size: number;
}
export interface AssetContext {
  id: string;
  assets?: NoteAsset[];
}
export function projectPdfUrl(noteId: string, name: string): string {
  if (noteId === "distinguishing-catheters-from-their-echoes-in-ultrasound-images") {
    return "https://gopalcb.github.io/deep-learning-and-image-processing/catheter-distinguishing";
  }
  return noteAssetUrl(noteId, name);
}

export function noteAssetUrl(noteId: string, name: string): string { return new URL('note-assets/' + encodeURIComponent(noteId) + '/assets/' + encodeURIComponent(name), document.baseURI).href; }
