"""单跳抽象问题。"""
from ragas.testset.synthesizers.single_hop.specific import SingleHopSpecificQuerySynthesizer

from .base import EvaluationTypeDefinition


def _create_synthesizer(llm):
    return SingleHopSpecificQuerySynthesizer(
        name="single_hop_abstract",
        llm=llm,
        llm_context=(
            "Generate an abstract single-hop question. Ask for the main idea, purpose, "
            "principle, or conclusion of the supplied context, and answer with a faithful summary."
        ),
    )


EVALUATION_TYPE = EvaluationTypeDefinition(
    name="single_hop_abstract",
    label="单跳抽象",
    implemented=True,
    default_weight=0.1,
    synthesizer_factory=_create_synthesizer,
)
