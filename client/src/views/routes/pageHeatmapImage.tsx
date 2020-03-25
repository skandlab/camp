import React from "react";
import {
	Grid,
	Button,
	Popup,
	Responsive,
	Segment,
	Header
} from "semantic-ui-react";
import { RouteComponentProps } from "react-router-dom";
import { handle_api_call } from "../../utils/request_handler";

import {
	TypeRouterProps,
	TypeInfoData,
	OPTIONS,
	ROUTE_ERROR,
	ROUTE_HEATMAP
} from "../../utils/constants";

import { urlPathwayCompareInfoData, urlPathwayImage } from "../../utils/api";
import { PlotBar } from "../plots/plot_bar";
import { browserHistory } from "../../utils/browser_history";
import { AppImage } from "../designSystem/image";

interface Props extends RouteComponentProps<TypeRouterProps> {}

interface State {
	options: TypeInfoData[];
}

/*
button to be used in mobile and tablet mode
*/
const FixedButton = () => (
	<Responsive maxWidth={1005}>
		<Button
			className="tabletButton"
			circular
			inverted
			icon="home"
			color="teal"
			size="huge"
			hidden
			onClick={() => browserHistory.push(ROUTE_HEATMAP)}
		/>
	</Responsive>
);

export class PathwayImage extends React.Component<Props, State> {
	constructor(props: Props) {
		super(props);

		this.state = {
			options: []
		};
	}

	componentDidMount() {
		handle_api_call(
			urlPathwayCompareInfoData({ ...this.props.match.params })
		)
			.then(resp =>
				this.setState({
					options: resp.data
				})
			)
			.catch(_ => browserHistory.push(ROUTE_ERROR));
	}

	render() {
		let __headings__ =
			OPTIONS.filter(
				val => val.value === this.props.match.params.comparisionType
			)[0].text +
			" of " +
			this.props.match.params.tumorType;

		return (
			<>
				<FixedButton />
				<Grid.Row centered>
					<Grid.Column width="2" textAlign="center" only="computer">
						<Popup
							trigger={
								<Button
									circular
									icon="left arrow"
									color="teal"
									onClick={() =>
										browserHistory.push(ROUTE_HEATMAP)
									}
								/>
							}
							content="back to heatmap"
						/>
					</Grid.Column>
					<Grid.Column computer={12} tablet={15}>
						<Segment textAlign="center">
							<Header>
								<b>{__headings__}</b>
								{" - "}
								<em>
									log<sub>2</sub> fold change
								</em>
							</Header>
						</Segment>
					</Grid.Column>
					<Grid.Column computer={2} only="computer" />
				</Grid.Row>
				<Grid.Row centered>
					<Grid.Column widescreen="8" computer="12" tablet="15">
						<Segment padded="very">
							<AppImage
								src={urlPathwayImage({
									...this.props.match.params
								})}
								alt={__headings__}
							/>
						</Segment>
					</Grid.Column>
				</Grid.Row>
				<Grid.Row centered>
					<Grid.Column computer={12} tablet={15}>
						{this.state.options.length > 0 ? (
							<PlotBar {...this.state} />
						) : null}
					</Grid.Column>
				</Grid.Row>
			</>
		);
	}
}
