import { expect, test } from "bun:test"
import { ConnectivityMap } from "../src/ConnectivityMap"

test("does not overwrite existing connectivity_net keys when adding new nets", () => {
  const cmap = new ConnectivityMap({
    connectivity_net0: ["vcc1", "vcc2"],
    connectivity_net2: ["gnd1", "gnd2"],
  })

  cmap.addConnections([["sig1", "sig2"]])

  expect(cmap.getIdsConnectedToNet("connectivity_net2")).toEqual([
    "gnd1",
    "gnd2",
  ])
  expect(cmap.areIdsConnected("gnd1", "sig1")).toBe(false)
  expect(cmap.areIdsConnected("sig1", "sig2")).toBe(true)
})
