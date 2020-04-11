import { AxiosRequestConfig } from "axios";
import { URL_API, URL_IMAGE, ROUTE_HEATMAP } from "./constants";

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

export const urlBanner = (): AxiosRequestConfig => {
	return {
		method: "GET",
		url: URL_API + "v1/banner"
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

export const urlPathwayImage = (props: {
	comparisionType: string;
	pathwayId: string;
	tumorType: string;
}) =>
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
) => [ROUTE_HEATMAP, comparisionType, pathwayId, tumorType].join("/");
