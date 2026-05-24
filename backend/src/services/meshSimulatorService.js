import VirtualDevice from "./virtualDevice.js";

class MeshSimulator {
  constructor() {
    this.devices = [
      new VirtualDevice("phone-alice"),
      new VirtualDevice("phone-bob"),
      new VirtualDevice("phone-charlie"),
      new VirtualDevice("phone-dave"),
      new VirtualDevice("phone-bridge", true) // 🌐 bridge node
    ];
  }

  // Inject packet into first device
  inject(packet) {
    this.devices[0].receive(packet);
  }

  // Gossip round
  gossip() {
    this.devices.forEach(device => {
      device.broadcast(this.devices);
    });
  }

  // Get packets from bridge nodes
  getBridgePackets() {
    return this.devices
      .filter(d => d.hasInternet)
      .flatMap(d => d.packets);
  }

  // Reset mesh
  reset() {
    this.devices.forEach(d => (d.packets = []));
  }
}

export default new MeshSimulator();