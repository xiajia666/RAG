"""对比类问题。"""
from ragas.testset.synthesizers.single_hop.specific import SingleHopSpecificQuerySynthesizer

from .base import EvaluationTypeDefinition


EVALUATION_TYPE = EvaluationTypeDefinition(
    name="comparative",
    label="对比类",
    implemented=True,
    default_weight=0.1,
    synthesizer_factory=lambda llm: SingleHopSpecificQuerySynthesizer(
        name="comparative",
        llm=llm,
        llm_context=(
            "Generate a comparison question about two or more entities, options, versions, or methods "
            "that appear in the context. The answer must state their similarities or differences from the text."
        ),
    ),
)
