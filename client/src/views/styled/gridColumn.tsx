import React from "react";
import { Grid, GridColumnProps } from "semantic-ui-react";

export const GridColumn: React.FunctionComponent<GridColumnProps> = props => (
	<Grid.Column
		mobile={16}
		tablet={16}
		computer={15}
		largeScreen={13}
		widescreen={11}
		{...props}
	>
		{props.children}
	</Grid.Column>
);
