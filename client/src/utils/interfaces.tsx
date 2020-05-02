import { DropdownItemProps, MessageProps } from "semantic-ui-react";

export interface InterfaceBrowseOptions {
	pathwayOptions: DropdownItemProps[];
	tumorOptions: DropdownItemProps[];
}

export interface InterfaceBanner {
	render: boolean;
	props?: MessageProps;
}

export interface InterfaceFoldchangePerComparisiontype {
	pathways: string[];
	keggIds: string[];
	foldChangeValues: number[][];
	tumorTypes: string[];
	tumorTypesAbbr: string[][];
}

export interface InterfaceMappingGenePathways extends DropdownItemProps {
	pathwayIndexes: number[];
}

export interface InterfaceExpression extends DropdownItemProps {
	expValues: {
		name: string;
		x: string[];
		y: number[];
	}[];
}
