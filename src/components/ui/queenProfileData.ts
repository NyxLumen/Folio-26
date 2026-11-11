// FOLIO 26 - High-Fidelity Chess Queen Lathe Profile Curves
// Extracted with sub-pixel fidelity from public/queen.png

import * as THREE from 'three';

export const QUEEN_BODY_PROFILE: [number, number][] = [[0.001, -1.6], [0.4506, -1.6], [0.6115, -1.5864], [0.6865, -1.5727], [0.7342, -1.5591], [0.7615, -1.5455], [0.7778, -1.5318], [0.7888, -1.5182], [0.7969, -1.5046], [0.8024, -1.4909], [0.8092, -1.4773], [0.8133, -1.4637], [0.816, -1.45], [0.8187, -1.4364], [0.8215, -1.4228], [0.8215, -1.4091], [0.8187, -1.3955], [0.8147, -1.3818], [0.8078, -1.3682], [0.7997, -1.3546], [0.786, -1.3409], [0.771, -1.3273], [0.7506, -1.3137], [0.7233, -1.3], [0.6988, -1.2864], [0.7151, -1.2728], [0.726, -1.2591], [0.7342, -1.2455], [0.7397, -1.2319], [0.7451, -1.2182], [0.7478, -1.2046], [0.7492, -1.191], [0.7478, -1.1773], [0.7478, -1.1637], [0.7451, -1.1501], [0.7397, -1.1364], [0.7342, -1.1228], [0.726, -1.1092], [0.7179, -1.0955], [0.7056, -1.0819], [0.6933, -1.0683], [0.6783, -1.0546], [0.666, -1.041], [0.6497, -1.0274], [0.636, -1.0137], [0.6238, -1.0001], [0.6115, -0.9865], [0.5979, -0.9728], [0.587, -0.9592], [0.5788, -0.9455], [0.5651, -0.9319], [0.557, -0.9183], [0.5461, -0.9046], [0.5379, -0.891], [0.5297, -0.8774], [0.5215, -0.8637], [0.5147, -0.8501], [0.5079, -0.8365], [0.5024, -0.8228], [0.497, -0.8092], [0.4915, -0.7956], [0.4861, -0.7819], [0.4833, -0.7683], [0.4779, -0.7547], [0.467, -0.741], [0.4465, -0.7274], [0.4383, -0.7138], [0.4315, -0.7001], [0.4261, -0.6865], [0.422, -0.6729], [0.4179, -0.6592], [0.4124, -0.6456], [0.4084, -0.632], [0.4043, -0.6183], [0.4002, -0.6047], [0.3961, -0.5911], [0.3934, -0.5774], [0.3879, -0.5638], [0.3852, -0.5501], [0.3797, -0.5365], [0.377, -0.5229], [0.3729, -0.5092], [0.3688, -0.4956], [0.3661, -0.482], [0.3634, -0.4683], [0.3593, -0.4547], [0.3552, -0.4411], [0.3524, -0.4274], [0.3497, -0.4138], [0.347, -0.4002], [0.3429, -0.3865], [0.3388, -0.3729], [0.3361, -0.3593], [0.3334, -0.3456], [0.3306, -0.332], [0.3279, -0.3184], [0.3252, -0.3047], [0.3225, -0.2911], [0.3197, -0.2775], [0.317, -0.2638], [0.3143, -0.2502], [0.3115, -0.2366], [0.3088, -0.2229], [0.3061, -0.2093], [0.3034, -0.1957], [0.3034, -0.182], [0.3006, -0.1684], [0.2979, -0.1548], [0.2952, -0.1411], [0.2952, -0.1275], [0.2925, -0.1138], [0.2897, -0.1002], [0.2897, -0.0866], [0.287, -0.0729], [0.287, -0.0593], [0.2843, -0.0457], [0.2843, -0.032], [0.2816, -0.0184], [0.2802, -0.0048], [0.2788, 0.0089], [0.2775, 0.0225], [0.2761, 0.0361], [0.2761, 0.0498], [0.2734, 0.0634], [0.2734, 0.077], [0.2734, 0.0907], [0.2706, 0.1043], [0.2706, 0.1179], [0.2706, 0.1316], [0.2706, 0.1452], [0.2679, 0.1588], [0.2679, 0.1725], [0.2679, 0.1861], [0.2679, 0.1997], [0.2679, 0.2134], [0.2679, 0.227], [0.2679, 0.2406], [0.2679, 0.2543], [0.2679, 0.2679], [0.2679, 0.2816], [0.2679, 0.2952], [0.2679, 0.3088], [0.2706, 0.3225], [0.2706, 0.3361], [0.272, 0.3497], [0.2734, 0.3634], [0.2761, 0.377], [0.2816, 0.3906], [0.2884, 0.4043], [0.3006, 0.4179], [0.3306, 0.4315], [0.3852, 0.4452], [0.437, 0.4588], [0.4588, 0.4724], [0.4711, 0.4861], [0.4779, 0.4997], [0.4806, 0.5133], [0.4861, 0.527], [0.4861, 0.5406], [0.4833, 0.5542], [0.4779, 0.5679], [0.4643, 0.5815], [0.4452, 0.5951], [0.407, 0.6088], [0.3906, 0.6224], [0.3961, 0.636], [0.3961, 0.6497], [0.3961, 0.6633], [0.392, 0.6769], [0.3879, 0.6906], [0.3579, 0.7042], [0.2938, 0.7179], [0.2816, 0.7315], [0.2843, 0.7451], [0.287, 0.7588], [0.2979, 0.7724], [0.3115, 0.786], [0.3143, 0.7997], [0.3143, 0.8133], [0.3143, 0.8269], [0.2897, 0.8406], [0.2897, 0.8542], [0.2993, 0.8678], [0.3102, 0.8815], [0.3197, 0.8951], [0.3293, 0.9087], [0.3388, 0.9224], [0.3497, 0.936], [0.3606, 0.9496], [0.3688, 0.9633], [0.3797, 0.9769], [0.3879, 0.9905], [0.3988, 1.0042], [0.4097, 1.0178], [0.4179, 1.0314], [0.4288, 1.0451], [0.4397, 1.0587], [0.4479, 1.0723], [0.4588, 1.086], [0.467, 1.0996], [0.4724, 1.1133], [0.4724, 1.1269], [0.4724, 1.1405], [0.4724, 1.1542], [0.4724, 1.1678], [0.4724, 1.1814], [0.4738, 1.1951], [0.4738, 1.2087], [0.4752, 1.2223], [0.4752, 1.236], [0.4752, 1.2496], [0.4752, 1.2632], [0.4765, 1.2769], [0.4765, 1.2905], [0.4765, 1.3041], [0.4752, 1.3178], [0.4752, 1.3191], [0.4467, 1.3341], [0.4039, 1.2991], [0.3089, 1.2491], [0.1901, 1.1991], [0.095, 1.1691], [0.001, 1.1591]];

export const QUEEN_FINIAL_PROFILE: [number, number][] = [[0.001, 1.1591], [0.1943, 1.3873], [0.182, 1.3982], [0.1677, 1.4091], [0.1534, 1.42], [0.1384, 1.4309], [0.1138, 1.4418], [0.0879, 1.4527], [0.0798, 1.4637], [0.0879, 1.4746], [0.0941, 1.4855], [0.0975, 1.4964], [0.0988, 1.5073], [0.0988, 1.5182], [0.0988, 1.5291], [0.0961, 1.54], [0.0907, 1.5509], [0.0852, 1.5618], [0.075, 1.5727], [0.062, 1.5836], [0.0416, 1.5945], [0.0225, 1.6], [0.001, 1.6]];

export const QUEEN_LOWER_BODY_PROFILE: [number, number][] = QUEEN_BODY_PROFILE.filter(([_, y]) => y <= 0.8815);

/**
 * 27 high-precision architectural landmark points defining the Staunton queen's
 * two-tier base pedestal, scotia, torus, tapered waist column, and double collar.
 * Optimized for bold, architectural planar facets matching the chiseled crown.
 */
export const QUEEN_FACETED_BODY_PROFILE: [number, number][] = [
  [0.0010, -1.6000],
  [0.4506, -1.6000],
  [0.6865, -1.5727],
  [0.7778, -1.5318],
  [0.8215, -1.4228],
  [0.7997, -1.3546],
  [0.6988, -1.2864],
  [0.7451, -1.2182],
  [0.7451, -1.1501],
  [0.7179, -1.0955],
  [0.5651, -0.9319],
  [0.4779, -0.7547],
  [0.4383, -0.7138],
  [0.3388, -0.3729],
  [0.2734, 0.0634],
  [0.2734, 0.3634],
  [0.3006, 0.4179],
  [0.4588, 0.4724],
  [0.4861, 0.5406],
  [0.4643, 0.5815],
  [0.3906, 0.6224],
  [0.3879, 0.6906],
  [0.2816, 0.7315],
  [0.3143, 0.7997],
  [0.3143, 0.8269],
  [0.2897, 0.8406],
  [0.3102, 0.8815]
];

/**
 * Generates the faceted lower body geometry (base plinth, scotia, torus, waist, collar)
 * with matching planar facets.
 */
export function createFacetedBodyGeometry(segments = 8): THREE.LatheGeometry {
  const points = QUEEN_FACETED_BODY_PROFILE.map(([r, y]) => new THREE.Vector2(Math.max(0.001, r), y));
  return new THREE.LatheGeometry(points, segments, 0, Math.PI * 2);
}

/**
 * Generates the authentic 8-point faceted diamond coronet crown geometry:
 * - 8 chiseled triangular teeth with sharp diamond ridges
 * - Deep V-cuts showing the spatial interior cavity depth
 * - Planar face normals oriented strictly outward for outer facets, and inward for cavity
 * - Beveled inner rim and inner cavity wall sloping to interior floor
 */
export function createFacetedCrownGeometry(): THREE.BufferGeometry {
  const crownGeo = new THREE.BufferGeometry();
  const vertices: number[] = [];
  const normals: number[] = [];

  const N = 8;
  // Tooth 0 aligned along +Z (camera front view, teeth tips at 0, 45, 90, etc.)
  const rotOffset = 0.0;

  const yNeck = 0.8815;
  const rNeck = 0.3102;

  const yBot = 0.95;
  const rBot = 0.365;

  const yMid = 1.08;
  const rMidRidge = 0.475;
  const rMidValley = 0.420;

  const yValley = 1.185; // Deep V-cut
  const rValley = 0.465;

  const yPeak = 1.348;
  const rPeak = 0.495;

  const yFloor = 0.94;
  const rFloor = 0.280;

  const tPeak = 0.038;
  const tValley = 0.040;

  function addFacet(
    a: THREE.Vector3,
    b: THREE.Vector3,
    c: THREE.Vector3,
    isOuter: boolean,
    forceUpward = false
  ) {
    const ab = new THREE.Vector3().subVectors(b, a);
    const ac = new THREE.Vector3().subVectors(c, a);
    const n = new THREE.Vector3().crossVectors(ab, ac);
    const len = n.length();
    if (len > 1e-6) n.divideScalar(len);

    let v1 = a.clone();
    let v2 = b.clone();
    let v3 = c.clone();

    if (forceUpward) {
      if (n.y < 0) {
        v1 = b.clone();
        v2 = a.clone();
        n.negate();
      }
    } else {
      const center = new THREE.Vector3()
        .add(v1)
        .add(v2)
        .add(v3)
        .divideScalar(3.0);
      const radial = new THREE.Vector3(center.x, 0, center.z);
      const rLen = radial.length();
      if (rLen > 1e-6) {
        radial.divideScalar(rLen);
        const dot = n.dot(radial);
        if ((isOuter && dot < 0) || (!isOuter && dot > 0)) {
          // Flip winding to guarantee proper normal direction
          v1 = c.clone();
          v3 = a.clone();
          n.negate();
        }
      }
    }

    vertices.push(v1.x, v1.y, v1.z, v2.x, v2.y, v2.z, v3.x, v3.y, v3.z);
    normals.push(n.x, n.y, n.z, n.x, n.y, n.z, n.x, n.y, n.z);
  }

  for (let k = 0; k < N; k++) {
    const theta_k = (k * 2 * Math.PI) / N + rotOffset;
    const phi_k = ((k - 0.5) * 2 * Math.PI) / N + rotOffset;
    const phi_next = ((k + 0.5) * 2 * Math.PI) / N + rotOffset;

    // Peak and valley rim vertices
    const P_k = new THREE.Vector3(rPeak * Math.sin(theta_k), yPeak, rPeak * Math.cos(theta_k));
    const V_k = new THREE.Vector3(rValley * Math.sin(phi_k), yValley, rValley * Math.cos(phi_k));
    const V_next = new THREE.Vector3(rValley * Math.sin(phi_next), yValley, rValley * Math.cos(phi_next));

    // Mid diamond facet vertices
    const M_k = new THREE.Vector3(rMidRidge * Math.sin(theta_k), yMid, rMidRidge * Math.cos(theta_k));
    const W_k = new THREE.Vector3(rMidValley * Math.sin(phi_k), yMid - 0.02, rMidValley * Math.cos(phi_k));
    const W_next = new THREE.Vector3(rMidValley * Math.sin(phi_next), yMid - 0.02, rMidValley * Math.cos(phi_next));

    // Bottom diamond crease
    const D_k = new THREE.Vector3(rBot * Math.sin(theta_k), yBot, rBot * Math.cos(theta_k));

    // Circular neck boundary vertices
    const B_k = new THREE.Vector3(rNeck * Math.sin(theta_k), yNeck, rNeck * Math.cos(theta_k));
    const B_val_k = new THREE.Vector3(rNeck * Math.sin(phi_k), yNeck, rNeck * Math.cos(phi_k));
    const B_val_next = new THREE.Vector3(rNeck * Math.sin(phi_next), yNeck, rNeck * Math.cos(phi_next));

    // Inner rim vertices (recessed for wall thickness)
    const P_k_in = new THREE.Vector3((rPeak - tPeak) * Math.sin(theta_k), yPeak - 0.012, (rPeak - tPeak) * Math.cos(theta_k));
    const V_k_in = new THREE.Vector3((rValley - tValley) * Math.sin(phi_k), yValley - 0.012, (rValley - tValley) * Math.cos(phi_k));
    const V_next_in = new THREE.Vector3((rValley - tValley) * Math.sin(phi_next), yValley - 0.012, (rValley - tValley) * Math.cos(phi_next));

    // Interior cavity floor vertices
    const F_k = new THREE.Vector3(rFloor * Math.sin(theta_k), yFloor, rFloor * Math.cos(theta_k));
    const F_val_k = new THREE.Vector3(rFloor * Math.sin(phi_k), yFloor, rFloor * Math.cos(phi_k));
    const F_val_next = new THREE.Vector3(rFloor * Math.sin(phi_next), yFloor, rFloor * Math.cos(phi_next));

    // 1. Outer diamond facets (chiseled planar faces with guaranteed outward normals)
    addFacet(P_k, V_k, M_k, true);
    addFacet(P_k, M_k, V_next, true);
    addFacet(M_k, V_k, W_k, true);
    addFacet(M_k, W_next, V_next, true);
    addFacet(M_k, W_k, D_k, true);
    addFacet(M_k, D_k, W_next, true);
    addFacet(D_k, W_k, B_k, true);
    addFacet(D_k, B_k, W_next, true);
    addFacet(W_k, B_val_k, B_k, true);
    addFacet(W_next, B_k, B_val_next, true);

    // 2. Top rim bevel edge facets (pointing upward)
    addFacet(P_k, P_k_in, V_k, false, true);
    addFacet(V_k, P_k_in, V_k_in, false, true);
    addFacet(P_k, V_next, P_k_in, false, true);
    addFacet(V_next, V_next_in, P_k_in, false, true);

    // 3. Inner cavity wall sloping down into the hollow cup (normals pointing inward)
    addFacet(P_k_in, F_k, V_k_in, false);
    addFacet(V_k_in, F_k, F_val_k, false);
    addFacet(P_k_in, V_next_in, F_k, false);
    addFacet(V_next_in, F_val_next, F_k, false);
  }

  crownGeo.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
  crownGeo.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  return crownGeo;
}

/**
 * Generates the faceted central dome and spherical apex orb rising from the interior cup cavity
 */
export function createFinialDomeGeometry(segments = 8): THREE.LatheGeometry {
  const domePoints: THREE.Vector2[] = [];
  
  // Interior floor connecting to the crown cavity
  domePoints.push(new THREE.Vector2(0.001, 0.94));
  domePoints.push(new THREE.Vector2(0.280, 0.94));
  domePoints.push(new THREE.Vector2(0.310, 1.08));
  domePoints.push(new THREE.Vector2(0.295, 1.26));
  domePoints.push(new THREE.Vector2(0.265, 1.33));
  domePoints.push(new THREE.Vector2(0.200, 1.38));
  domePoints.push(new THREE.Vector2(0.125, 1.435));
  domePoints.push(new THREE.Vector2(0.082, 1.452));
  domePoints.push(new THREE.Vector2(0.080, 1.463));
  domePoints.push(new THREE.Vector2(0.099, 1.518));
  domePoints.push(new THREE.Vector2(0.070, 1.570));
  domePoints.push(new THREE.Vector2(0.001, 1.600));

  return new THREE.LatheGeometry(domePoints, segments, 0, Math.PI * 2);
}


