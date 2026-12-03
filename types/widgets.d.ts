// Balises des widgets de l'agence (https://widget.matiss-cottard.com : v3.js pour les avis Google,
// v/social-*.js pour Instagram, LinkedIn et Facebook).
import 'react'

type WidgetAttrs = React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
  slug?: string
  platform?: string
  template?: string
  columns?: string
  'max-posts'?: string
  'post-click'?: string
}

declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      'google-reviews-widget': WidgetAttrs
      'social-feed-widget': WidgetAttrs
    }
  }
}
