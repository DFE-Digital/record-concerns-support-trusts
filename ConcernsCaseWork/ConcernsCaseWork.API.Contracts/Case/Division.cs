using System.ComponentModel;

namespace ConcernsCaseWork.API.Contracts.Case;

public enum Division
{
	[Description("Trust Regulation")]
	SFSO = 1,
	[Description("Regions Group")]
	RegionsGroup = 2,
}