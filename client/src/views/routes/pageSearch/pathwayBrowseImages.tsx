import React from "react";
import { Grid, Segment, Header } from "semantic-ui-react";

import {
	TypeInfoData,
	TypeTumorLists,
	OPTIONS,
	TypeComparision
} from "../../../utils/constants";

import { urlPathwayImage } from "../../../utils/api";
import { AppImage } from "../../designSystem/image";
import { PlotBar } from "../../plots/plot_bar";

interface Props {
	tumorType: TypeTumorLists;
	pathwayId: string;
	options: TypeInfoData[];
}

export class PathwayBrowseImages extends React.Component<Props, {}> {
	render() {
		let __headings__ = "";
		return (
			<>
				{OPTIONS.map(val => (
					<Grid.Row centered key={val.value as string}>
						<Grid.Column computer={12} tablet={15}>
							<Header as="h3" attached="top">
								{val.text}
							</Header>
							<Segment attached>
								<AppImage
									src={urlPathwayImage({
										comparisionType: val.value as TypeComparision,
										...this.props
									})}
									alt={__headings__}
								/>
							</Segment>
						</Grid.Column>
					</Grid.Row>
				))}
				<Grid.Row centered>
					<Grid.Column computer={12} tablet={15}>
						{this.props.options.length > 0 ? (
							<PlotBar {...this.props} />
						) : null}
					</Grid.Column>
				</Grid.Row>
			</>
		);
	}
}
