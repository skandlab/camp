import React from "react";
import { Grid } from "semantic-ui-react";
import { handle_api_call } from "../../utils/request_handler";

import { TypeInfoData, OPTIONS, ROUTE_ERROR } from "../../utils/constants";

import { urlPathwayCompareInfoData } from "../../utils/api";
import { browserHistory } from "../../utils/browser_history";
import { GridColumn } from "./gridColumn";
import { PathwayBrowseImages } from "../routes/pageSearch/pathwayBrowseImages";

interface Props {
	comparisionType: string;
	pathwayId: string;
	tumorType: string;
}

interface State {
	barPlotData: TypeInfoData[];
}

export class ImageBarplot extends React.Component<Props, State> {
	constructor(props: Props) {
		super(props);

		this.state = {
			barPlotData: []
		};
	}

	componentDidMount() {
		handle_api_call(urlPathwayCompareInfoData({ ...this.props }))
			.then(resp =>
				this.setState({
					barPlotData: resp.data
				})
			)
			.catch(_ => browserHistory.push(ROUTE_ERROR));
	}

	render() {
		return (
			<Grid.Row centered>
				<GridColumn>
					<PathwayBrowseImages
						imageData={OPTIONS.filter(
							val => val.value === this.props.comparisionType
						)}
						{...this.state}
						{...this.props}
					/>
				</GridColumn>
			</Grid.Row>
		);
	}
}
