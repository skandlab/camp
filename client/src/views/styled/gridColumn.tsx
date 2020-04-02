import React from "react";
import { Grid, GridColumnProps } from "semantic-ui-react";

export const GridColumn: React.FunctionComponent<GridColumnProps> = props => (
	<Grid.Column widescreen="10" computer="12" tablet="15" {...props}>
		{props.children}
	</Grid.Column>
);
