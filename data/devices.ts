import { DeviceModelSpec, DeviceBrand, IphoneModelSpec, SamsungModelSpec, HuaweiModelSpec, XiaomiModelSpec, RetroCameraSpec } from "@/types";
import { iphoneSpecsData } from "./iphoneSpecs";
import { samsungSpecsData as rawSamsungSSpecs } from "./samsungSpecs";
import { samsungZSpecsData } from "./samsungZSpecs";
import { samsungASpecsData } from "./samsungASpecs";
import { huaweiSpecsData } from "./huaweiSpecs";
import { xiaomiSpecsData } from "./xiaomiSpecs";
import { retroSpecsData, retroSettingGuides, retroScenarios } from "./retroSpecs";

export const samsungSSpecsData: SamsungModelSpec[] = rawSamsungSSpecs;
export { iphoneSpecsData, samsungZSpecsData, samsungASpecsData, huaweiSpecsData, xiaomiSpecsData, retroSpecsData, retroSettingGuides, retroScenarios };

export const samsungSpecsData: SamsungModelSpec[] = [
  ...samsungSSpecsData,
  ...samsungZSpecsData,
  ...samsungASpecsData,
];

export const allDevices: DeviceModelSpec[] = [
  ...iphoneSpecsData,
  ...samsungSpecsData,
  ...huaweiSpecsData,
  ...xiaomiSpecsData,
];

export const totalDeviceCount = allDevices.length;
export const iphoneCount = iphoneSpecsData.length;
export const samsungSCount = samsungSSpecsData.length;
export const samsungZCount = samsungZSpecsData.length;
export const samsungACount = samsungASpecsData.length;
export const samsungCount = samsungSpecsData.length;
export const huaweiCount = huaweiSpecsData.length;
export const xiaomiCount = xiaomiSpecsData.length;
export const xiaomiLeicaCount = xiaomiSpecsData.filter(d => d.xiaomiSubSeries === "xiaomi-leica").length;
export const xiaomiTCount = xiaomiSpecsData.filter(d => d.xiaomiSubSeries === "xiaomi-t").length;
export const redmiNoteCount = xiaomiSpecsData.filter(d => d.xiaomiSubSeries === "redmi-note").length;
export const pocoCount = xiaomiSpecsData.filter(d => d.xiaomiSubSeries === "poco").length;
export const retroCameraCount = retroSpecsData.length;

export function getDeviceById(id: string): DeviceModelSpec | undefined {
  return allDevices.find((device) => device.id === id);
}

export function getDevicesByBrand(brand: DeviceBrand): DeviceModelSpec[] {
  return allDevices.filter((device) => device.brand === brand);
}

export function getSamsungSModels(): SamsungModelSpec[] {
  return samsungSSpecsData;
}

export function getSamsungZModels(): SamsungModelSpec[] {
  return samsungZSpecsData;
}

export function getSamsungAModels(): SamsungModelSpec[] {
  return samsungASpecsData;
}

export function getHuaweiModels(): HuaweiModelSpec[] {
  return huaweiSpecsData;
}

export function getXiaomiModels(): XiaomiModelSpec[] {
  return xiaomiSpecsData;
}

export function getXiaomiLeicaModels(): XiaomiModelSpec[] {
  return xiaomiSpecsData.filter(d => d.xiaomiSubSeries === "xiaomi-leica");
}

export function getXiaomiTModels(): XiaomiModelSpec[] {
  return xiaomiSpecsData.filter(d => d.xiaomiSubSeries === "xiaomi-t");
}

export function getRedmiNoteModels(): XiaomiModelSpec[] {
  return xiaomiSpecsData.filter(d => d.xiaomiSubSeries === "redmi-note");
}

export function getPocoModels(): XiaomiModelSpec[] {
  return xiaomiSpecsData.filter(d => d.xiaomiSubSeries === "poco");
}

export function getIphoneModel(id: string): IphoneModelSpec | undefined {
  return iphoneSpecsData.find((device) => device.id === id);
}

export function getSamsungModel(id: string): SamsungModelSpec | undefined {
  return samsungSpecsData.find((device) => device.id === id);
}

export function getHuaweiModel(id: string): HuaweiModelSpec | undefined {
  return huaweiSpecsData.find((device) => device.id === id);
}

export function getXiaomiModel(id: string): XiaomiModelSpec | undefined {
  return xiaomiSpecsData.find((device) => device.id === id);
}

export function getRetroCameras(): RetroCameraSpec[] {
  return retroSpecsData;
}

export function getRetroCameraById(id: string): RetroCameraSpec | undefined {
  return retroSpecsData.find((cam) => cam.id === id);
}
