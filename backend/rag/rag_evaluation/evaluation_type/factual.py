"""事实类问题。"""
from ragas.testset.synthesizers.single_hop.specific import SingleHopSpecificQuerySynthesizer

from .base import EvaluationTypeDefinition


def _create_synthesizer(llm):
    return SingleHopSpecificQuerySynthesizer(
        name="factual",
        llm=llm,
        llm_context=(
            "Generate a factual question whose answer is a concrete person, date, number, "
            "place, name, status, or other explicitly stated fact. Do not ask for unsupported inference."
        ),
    )


EVALUATION_TYPE = EvaluationTypeDefinition(
    name="factual",
    label="事实类",
    implemented=True,
    default_weight=0.1,
    synthesizer_factory=_create_synthesizer,
)
