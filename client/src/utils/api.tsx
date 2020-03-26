import { AxiosRequestConfig } from "axios";
import {
	URL_API,
	TypeRouterProps,
	URL_ROUTE_PREFIX,
	URL_IMAGE
} from "./constants";

export const urlComparisionData = (
	comparisionType: string
): AxiosRequestConfig => {
	return {
		method: "GET",
		url: URL_API + "v1/pathway/compare/" + comparisionType
	};
};

export const urlPathwayImageGenerate = (
	comparisionType: string,
	pathwayId: string,
	tumorType: string
): AxiosRequestConfig => {
	return {
		method: "GET",
		url:
			URL_API +
			"v1/pathway/image/" +
			[comparisionType, pathwayId, tumorType].join("/")
	};
};

export const urlPathwayCompareInfoData = (props: {
	comparisionType: string;
	pathwayId: string;
	tumorType: string;
}): AxiosRequestConfig => {
	return {
		method: "GET",
		url:
			URL_API +
			"v1/pathway/info/" +
			[props.comparisionType, props.pathwayId, props.tumorType].join("/")
	};
};

export const urlPathwayInfoData = (
	pathwayId: string,
	tumorType: string
): AxiosRequestConfig => {
	return {
		method: "GET",
		url: URL_API + "v1/pathway/info/" + [pathwayId, tumorType].join("/")
	};
};

export const urlMetadata = (): AxiosRequestConfig => {
	return {
		method: "GET",
		url: URL_API + "v1/metadata"
	};
};

export const urlPathwayGene = (): AxiosRequestConfig => {
	return {
		method: "GET",
		url: URL_API + "v1/pathway/gene"
	};
};

export const urlPathwayImage = (props: TypeRouterProps) =>
	URL_IMAGE +
	"/hsa" +
	props.pathwayId +
	"." +
	props.comparisionType +
	"_" +
	props.tumorType +
	".png";

export const routeInfo = (
	comparisionType: string,
	pathwayId: string,
	tumorType: string
) =>
	URL_ROUTE_PREFIX +
	"/image/" +
	[comparisionType, pathwayId, tumorType].join("/");
