import React from "react";
import { Grid } from "semantic-ui-react";
import { handle_api_call } from "../../../utils/request_handler";

import { TypeInfoData, OPTIONS, ROUTE_ERROR } from "../../../utils/constants";

import { urlPathwayCompareInfoData, urlPathwayImage } from "../../../utils/api";
import { PlotBar } from "../../plots/plot_bar";
import { browserHistory } from "../../../utils/browser_history";
import { AppImage } from "../../designSystem/image";
import { GridColumn } from "../../designSystem/gridColumn";

interface Props {
	comparisionType: string;
	pathwayId: string;
	tumorType: string;
}

interface State {
	options: TypeInfoData[];
}

export class ImageBarplot extends React.Component<Props, State> {
	constructor(props: Props) {
		super(props);

		this.state = {
			options: []
		};
	}

	componentDidMount() {
		handle_api_call(urlPathwayCompareInfoData({ ...this.props }))
			.then(resp =>
				this.setState({
					options: resp.data
				})
			)
			.catch(_ => browserHistory.push(ROUTE_ERROR));
	}

	render() {
		let __headings__ =
			OPTIONS.filter(val => val.value === this.props.comparisionType)[0]
				.text +
			" of " +
			this.props.tumorType;

		return (
			<>
				<Grid.Row centered>
					<GridColumn>
						<AppImage
							src={urlPathwayImage({
								...this.props
							})}
							alt={__headings__}
						/>
					</GridColumn>
				</Grid.Row>
				<Grid.Row centered>
					<GridColumn>
						{this.state.options.length > 0 ? (
							<PlotBar {...this.state} />
						) : null}
					</GridColumn>
				</Grid.Row>
			</>
		);
	}
}
