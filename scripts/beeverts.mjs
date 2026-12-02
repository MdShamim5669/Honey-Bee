// Dump bee.glb POSITION data (decodes EXT_meshopt_compression) -> /tmp/bee_pos.json
import fs from 'fs'
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js'
const buf = fs.readFileSync('public/models/bee.glb')
const jlen = buf.readUInt32LE(12); const json = JSON.parse(buf.slice(20, 20 + jlen).toString())
const bin = buf.slice(20 + jlen + 8)
await MeshoptDecoder.ready
const getView = (i) => {
  const bv = json.bufferViews[i]; const ext = bv.extensions?.EXT_meshopt_compression
  if (!ext) return new Uint8Array(bin.buffer, bin.byteOffset + (bv.byteOffset||0), bv.byteLength)
  const src = new Uint8Array(bin.buffer, bin.byteOffset + (ext.byteOffset||0), ext.byteLength)
  const out = new Uint8Array(ext.count * ext.byteStride)
  MeshoptDecoder.decodeGltfBuffer(out, ext.count, ext.byteStride, src, ext.mode, ext.filter)
  return out
}
console.log('extUsed', json.extensionsUsed, 'meshes', json.meshes.map(m=>m.primitives.length), 'nodes', json.nodes.map(n=>({m:n.mesh,s:n.scale,t:n.translation,r:n.rotation})))
const prim = json.meshes[0].primitives[0]; const acc = json.accessors[prim.attributes.POSITION]
console.log('pos acc', acc.componentType, acc.normalized, acc.count, acc.min, acc.max, 'attrs', Object.keys(prim.attributes))
const view = getView(acc.bufferView); const stride = json.bufferViews[acc.bufferView].byteStride || json.bufferViews[acc.bufferView].extensions?.EXT_meshopt_compression?.byteStride
const dv = new DataView(view.buffer, view.byteOffset, view.byteLength)
const pts = []
for (let i = 0; i < acc.count; i++) { const o = i * stride + (acc.byteOffset||0); const r = []
  for (let k = 0; k < 3; k++) { let v
    if (acc.componentType === 5126) v = dv.getFloat32(o + 4*k, true)
    else if (acc.componentType === 5122) { v = dv.getInt16(o + 2*k, true); if (acc.normalized) v = Math.max(v/32767,-1) }
    else if (acc.componentType === 5123) { v = dv.getUint16(o + 2*k, true); if (acc.normalized) v/=65535 }
    else if (acc.componentType === 5120) { v = dv.getInt8(o + k); if (acc.normalized) v = Math.max(v/127,-1) }
    r.push(v) } pts.push(r) }
fs.writeFileSync('/tmp/bee_pos.json', JSON.stringify(pts))
