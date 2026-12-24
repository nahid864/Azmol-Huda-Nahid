import camera from './camera'
import slats from './slats'
import reel from './reel'
import layers from './layers'
import chat from './chat'
import bugfix from './bugfix'
import solar from './solar'
import tape from './tape'
import iris from './iris'

/** One kind of motion per project, chosen for what the project does. */
export const SCENES = {
  medicore: camera,
  savoria: slats,
  'nui-studio': reel,
  'everyday-crackers': layers,
  nuigent: chat,
  'nui-dev': bugfix,
  azlin: solar,
  bloomsberry: tape,
  beanova: iris,
}
